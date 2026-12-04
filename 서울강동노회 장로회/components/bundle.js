/* @ds-bundle: {"format":4,"namespace":"Presbytery","components":[{"name":"Button"},{"name":"Badge"},{"name":"Card"},{"name":"VoteCard"},{"name":"ShareButton"},{"name":"AdminBar"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(' ');
  }

  /* Button — 알약 모양 버튼 */
  function Button(props) {
    var variant = props.variant || 'primary';
    var size = props.size || 'md';
    return h(
      'button',
      {
        type: props.type || 'button',
        className: cx(
          'pb-btn',
          'pb-btn--' + variant,
          'pb-btn--' + size,
          props.fullWidth && 'pb-btn--full',
          props.className
        ),
        disabled: props.disabled,
        onClick: props.onClick
      },
      props.icon ? h('span', { className: 'pb-btn__icon', 'aria-hidden': true }, props.icon) : null,
      h('span', null, props.children)
    );
  }

  /* Badge — 상태·분류 표시 */
  function Badge(props) {
    var tone = props.tone || 'neutral';
    if (tone === 'info') tone = 'brand'; /* 1판 이름 호환 */
    return h('span', { className: cx('pb-badge', 'pb-badge--' + tone, props.className) }, props.children);
  }

  /* Card — 앨범·공지·일정 카드 */
  function Card(props) {
    var Tag = props.href ? 'a' : props.onClick ? 'button' : 'div';
    var interactive = Tag !== 'div';
    var attrs = { className: cx('pb-card', interactive && 'pb-card--interactive', props.className) };
    if (props.href) attrs.href = props.href;
    if (props.onClick) {
      attrs.onClick = props.onClick;
      attrs.type = 'button';
    }
    var media = null;
    if (props.image) {
      media = h('img', { className: 'pb-card__media', src: props.image, alt: props.imageAlt || '' });
    } else if (props.mediaLabel) {
      media = h('div', { className: 'pb-card__media pb-card__media--empty', 'aria-hidden': true }, props.mediaLabel);
    }
    return h(
      Tag,
      attrs,
      media,
      h(
        'div',
        { className: 'pb-card__body' },
        props.badge ? h('div', { className: 'pb-card__badge' }, props.badge) : null,
        h('div', { className: 'pb-card__title' }, props.title),
        props.meta ? h('div', { className: 'pb-card__meta' }, props.meta) : null,
        props.children ? h('div', { className: 'pb-card__content' }, props.children) : null
      )
    );
  }

  /* VoteCard — 투표 하나 */
  var STATUS = {
    open: { tone: 'success', label: '진행 중' },
    upcoming: { tone: 'brand', label: '예정' },
    closed: { tone: 'danger', label: '마감' }
  };
  var uid = 0;

  function VoteCard(props) {
    var status = STATUS[props.status] ? props.status : 'open';
    var st = STATUS[status];
    var options = props.options || [];
    var askName = props.askName !== false;
    var showVoters = props.showVoters !== undefined ? !!props.showVoters : true;

    var sSel = React.useState(props.myChoice || null);
    var selected = sSel[0], setSelected = sSel[1];
    var sConf = React.useState(false);
    var confirming = sConf[0], setConfirming = sConf[1];
    var sVoted = React.useState(!!props.myChoice);
    var voted = sVoted[0], setVoted = sVoted[1];
    var sJust = React.useState(false);
    var justVoted = sJust[0], setJustVoted = sJust[1];
    var sName = React.useState(props.myName || '');
    var name = sName[0], setName = sName[1];
    var sTried = React.useState(false);
    var tried = sTried[0], setTried = sTried[1];
    var sOpen = React.useState(function () {
      if (props.openVoters !== undefined) return props.openVoters;
      /* 진행 중이고 이미 투표했으면 내가 고른 선택지를 펼칩니다. */
      if (status === 'open' && props.myChoice) return props.myChoice;
      /* 마감된 투표는 가장 많이 받은 선택지의 이름 목록을 처음부터 펼쳐 둡니다. */
      if (status !== 'closed' || !options.length) return null;
      var top = options[0];
      options.forEach(function (o) { if ((o.votes || 0) > (top.votes || 0)) top = o; });
      return top.id;
    });
    var openId = sOpen[0], setOpenId = sOpen[1];
    var sFind = React.useState('');
    var find = sFind[0], setFind = sFind[1];
    var nameRef = React.useRef(null);
    if (nameRef.current === null) nameRef.current = 'pb-vote-' + (++uid);
    var idBase = nameRef.current;

    var readOnly = !!props.readOnly;
    var showResults = voted || status === 'closed' || (readOnly && status === 'open' && props.showTally);
    var myName = name.trim();
    var counts = options.map(function (o) {
      return (o.votes || 0) + (justVoted && o.id === selected ? 1 : 0);
    });
    var total = counts.reduce(function (a, b) { return a + b; }, 0);
    var selectedLabel = '';
    options.forEach(function (o) { if (o.id === selected) selectedLabel = o.label; });

    function votersOf(o) {
      var list = (o.voters || []).slice();
      if (voted && myName && o.id === selected && list.indexOf(myName) < 0) list.unshift(myName);
      return list;
    }

    function ask() {
      setTried(true);
      if (selected && (!askName || myName)) setConfirming(true);
    }
    function submit() {
      setVoted(true);
      setJustVoted(true);
      setConfirming(false);
      /* 진행 중인 투표는 투표하자마자 내가 고른 선택지의 이름 목록을 펼쳐 내 이름을 보여 줍니다. */
      if (props.openVoters === undefined) { setFind(''); setOpenId(selected); }
      if (props.onVote) props.onVote(selected, myName);
    }

    var header = h(
      'div',
      { className: 'pb-vote__head' },
      h(
        'div',
        { className: 'pb-vote__badges' },
        h(Badge, { tone: st.tone }, st.label)
      ),
      h('h3', { className: 'pb-vote__title' }, props.title),
      props.deadline ? h('p', { className: 'pb-vote__meta' }, (status === 'upcoming' ? '시작 ' : '마감 ') + props.deadline) : null,
      props.description ? h('p', { className: 'pb-vote__desc' }, props.description) : null
    );

    function namesPanel(o, i) {
      var all = votersOf(o);
      var q = find.trim();
      var shown = q ? all.filter(function (n) { return n.indexOf(q) >= 0; }) : all;
      return h(
        'div',
        { className: 'pb-vote__names', id: idBase + '-n-' + o.id },
        h('p', { className: 'pb-vote__nameshead' }, '‘' + o.label + '’에 투표한 분 ' + counts[i] + '명'),
        all.length > 12
          ? h(
              'label',
              { className: 'pb-vote__find' },
              h('span', { className: 'pb-vote__findlabel' }, '이름 찾기'),
              h('input', { className: 'pb-vote__input', type: 'search', value: find, placeholder: '예: 김', onChange: function (e) { setFind(e.target.value); } })
            )
          : null,
        all.length
          ? (shown.length
              ? h(
                  'ul',
                  { className: 'pb-vote__namelist', 'aria-label': o.label + ' 투표자' },
                  shown.map(function (n, k) {
                    var me = voted && myName && n === myName && o.id === selected;
                    return h('li', { key: n + k, className: cx('pb-vote__name', me && 'pb-vote__name--me') }, n, me ? ' (나)' : null);
                  })
                )
              : h('p', { className: 'pb-vote__note' }, '‘' + q + '’ 이름이 없습니다.'))
          : h('p', { className: 'pb-vote__note' }, '아직 고른 분이 없습니다.')
      );
    }

    var body;
    if (showResults) {
      body = h(
        'ul',
        { className: 'pb-vote__results', 'aria-label': '투표 결과' },
        options.map(function (o, i) {
          var pct = total ? Math.round((counts[i] / total) * 100) : 0;
          var rowInner = [
            h(
              'span',
              { key: 'r', className: 'pb-vote__row' },
              h(
                'span',
                { className: 'pb-vote__label' },
                o.label,
                voted && o.id === selected ? h('span', { className: 'pb-vote__mine' }, ' · 내 선택') : null
              ),
              h('span', { className: 'pb-vote__count' }, counts[i] + '표 · ' + pct + '%')
            ),
            h('span', { key: 't', className: 'pb-vote__track', 'aria-hidden': true }, h('span', { className: 'pb-vote__bar', style: { width: pct + '%' } }))
          ];
          if (!showVoters) return h('li', { key: o.id }, rowInner);
          var isOpen = openId === o.id;
          return h(
            'li',
            { key: o.id, className: cx('pb-vote__res', isOpen && 'pb-vote__res--open') },
            h(
              'button',
              {
                type: 'button',
                className: 'pb-vote__who',
                'aria-expanded': isOpen,
                'aria-controls': idBase + '-n-' + o.id,
                onClick: function () { setFind(''); setOpenId(isOpen ? null : o.id); }
              },
              rowInner,
              h('span', { className: 'pb-vote__more' }, isOpen ? '이름 접기' : '이름 보기',
                h('svg', { className: 'pb-vote__chev', viewBox: '0 0 24 24', width: 18, height: 18, 'aria-hidden': true },
                  h('path', { d: 'M6 9l6 6 6-6', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' })))
            ),
            isOpen ? namesPanel(o, i) : null
          );
        })
      );
    } else if (readOnly) {
      body = h(
        'ul',
        { className: 'pb-vote__plain', 'aria-label': '선택지' },
        options.map(function (o) { return h('li', { key: o.id }, o.label); })
      );
    } else {
      var disabled = status !== 'open' || confirming;
      var nameErr = askName && tried && !myName;
      body = h(
        'div',
        { className: 'pb-vote__form' },
        h(
          'fieldset',
          { className: 'pb-vote__options', disabled: disabled },
          h('legend', { className: 'pb-vote__legend' }, '선택지'),
          options.map(function (o) {
            var on = o.id === selected;
            return h(
              'label',
              { key: o.id, className: cx('pb-vote__opt', on && 'pb-vote__opt--on', disabled && 'pb-vote__opt--disabled') },
              h('input', {
                type: 'radio',
                name: idBase,
                value: o.id,
                checked: on,
                disabled: disabled,
                onChange: function () { setSelected(o.id); }
              }),
              h('span', { className: 'pb-vote__dot', 'aria-hidden': true }),
              h('span', null, o.label)
            );
          })
        ),
        askName && status === 'open'
          ? h(
              'div',
              { className: 'pb-vote__field' },
              h('label', { className: 'pb-vote__fieldlabel', htmlFor: idBase + '-name' }, '이름'),
              h('input', {
                id: idBase + '-name',
                className: cx('pb-vote__input', nameErr && 'pb-vote__input--err'),
                type: 'text',
                autoComplete: 'name',
                maxLength: 20,
                placeholder: '예: 김철수',
                value: name,
                disabled: disabled,
                'aria-invalid': nameErr || undefined,
                'aria-describedby': idBase + '-hint',
                onChange: function (e) { setName(e.target.value); }
              }),
              h('p', { id: idBase + '-hint', className: nameErr ? 'pb-vote__err' : 'pb-vote__note' },
                nameErr ? '이름을 적어 주십시오.'
                  : '이름이 결과에서 고른 선택지 아래에 보입니다.')
            )
          : null
      );
    }

    var footer = null;
    if (readOnly && status !== 'closed') {
      footer = h('p', { className: 'pb-vote__note' }, props.readOnlyNote || (status === 'open' ? '투표 화면에서 이름을 적고 투표합니다.' : '투표가 시작되면 투표 화면에서 할 수 있습니다.'));
    } else if (status === 'open' && !voted) {
      footer = confirming
        ? h(
            'div',
            { className: 'pb-vote__actions', role: 'group', 'aria-label': '투표 확인' },
            h('p', { className: 'pb-vote__confirm' }, (askName ? myName + ' 님, ' : '') + '‘' + selectedLabel + '’(으)로 투표합니다. 제출 후에는 바꿀 수 없습니다.'),
            h(Button, { onClick: submit }, '투표합니다'),
            h(Button, { variant: 'secondary', onClick: function () { setConfirming(false); } }, '다시 고르기')
          )
        : h(
            'div',
            { className: 'pb-vote__actions' },
            h(Button, { onClick: ask }, '투표하기'),
            tried && !selected ? h('p', { className: 'pb-vote__err' }, '선택지를 하나 고르십시오.') : null
          );
    } else if (status === 'open' && voted) {
      footer = h('p', { className: 'pb-vote__note', role: 'status' }, (myName ? myName + ' 님의 ' : '') + '투표가 완료되었습니다. 총 ' + total + '명 참여' + (showVoters ? ' · 선택지를 누르면 이름이 보입니다.' : ''));
    } else if (status === 'upcoming') {
      footer = h('p', { className: 'pb-vote__note' }, '투표가 시작되면 선택할 수 있습니다.');
    } else if (status === 'closed') {
      footer = h('p', { className: 'pb-vote__note' }, '투표가 마감되었습니다. 총 ' + total + '명 참여' + (showVoters ? ' · 선택지를 누르면 이름이 보입니다.' : ''));
    }

    return h('section', { className: cx('pb-vote', props.className) }, header, body, footer);
  }


  /* ShareButton — 공유하기 버튼과 보내기 창 */
  var SHARE_ICONS = {
    share: 'M18 8a3 3 0 1 0-2.8-4M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.6 13.5l6.8 4M15.4 6.5l-6.8 4',
    kakao: 'M12 4C7 4 3 7.1 3 11c0 2.5 1.7 4.7 4.2 5.9L6.5 20l3.6-2.3c.6.1 1.2.1 1.9.1 5 0 9-3.1 9-7s-4-7-9-7Z',
    sms: 'M4 5h16v11H8l-4 4V5Zm4 5h8M8 13h5',
    copy: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    more: 'M5 12h.01M12 12h.01M19 12h.01'
  };
  function ShareIcon(props) {
    return h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: SHARE_ICONS[props.name] }));
  }
  var shareUid = 0;

  function ShareButton(props) {
    var sOpen = React.useState(!!props.defaultOpen);
    var open = sOpen[0], setOpen = sOpen[1];
    var sMsg = React.useState('');
    var msg = sMsg[0], setMsg = sMsg[1];
    var btnRef = React.useRef(null);
    var dlgRef = React.useRef(null);
    var idRef = React.useRef(null);
    if (idRef.current === null) idRef.current = 'pb-share-' + (++shareUid);
    var title = props.title || '';
    var url = props.url || (typeof location !== 'undefined' ? location.href : '');
    var canNative = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

    function close() {
      setOpen(false);
      setMsg('');
      if (btnRef.current) btnRef.current.focus();
    }

    React.useEffect(function () {
      if (!open || !dlgRef.current) return undefined;
      var dlg = dlgRef.current;
      var first = dlg.querySelector('.pb-share__opt');
      if (first) first.focus();
      function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); close(); return; }
        if (e.key !== 'Tab') return;
        var f = dlg.querySelectorAll('button:not([disabled])');
        if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
      document.addEventListener('keydown', onKey);
      return function () { document.removeEventListener('keydown', onKey); };
    }, [open]);

    function copied() { setMsg('링크를 복사했습니다. 카카오톡이나 문자 창에 붙여 넣으십시오.'); }
    function copyFallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        copied();
      } catch (e) {
        setMsg('복사하지 못했습니다. 주소를 길게 눌러 복사하십시오.');
      }
    }
    function pick(method) {
      if (props.onShare) props.onShare(method, { title: title, url: url });
      if (method === 'copy') {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(copied, copyFallback);
        else copyFallback();
      } else if (method === 'native') {
        navigator.share({ title: title, text: props.text || title, url: url }).catch(function () {});
      } else if (method === 'kakao') {
        setMsg('카카오톡을 엽니다. 받는 분이나 단체방을 고르십시오.');
      } else if (method === 'sms') {
        setMsg('문자 앱을 엽니다. 받는 분을 고르십시오.');
      }
    }

    var options = [
      { id: 'kakao', label: '카카오톡으로 보내기' },
      { id: 'sms', label: '문자로 보내기' },
      { id: 'copy', label: '링크 복사' }
    ];
    if (canNative) options.push({ id: 'native', label: '다른 앱으로 보내기', icon: 'more' });

    var note = props.note || null;

    var dialog = !open ? null : h(
      'div',
      { className: 'pb-share__scrim', onMouseDown: function (e) { if (e.target === e.currentTarget) close(); } },
      h(
        'div',
        { ref: dlgRef, className: 'pb-share', role: 'dialog', 'aria-modal': true, 'aria-labelledby': idRef.current },
        h(
          'div',
          { className: 'pb-share__head' },
          h('h2', { className: 'pb-share__title', id: idRef.current }, '공유하기'),
          h('button', { type: 'button', className: 'pb-share__close', onClick: close }, '닫기')
        ),
        h(
          'div',
          { className: 'pb-share__preview' },
          h('strong', null, title),
          h('span', null, url)
        ),
        note ? h('p', { className: 'pb-share__note' }, note) : null,
        h(
          'ul',
          { className: 'pb-share__list' },
          options.map(function (o) {
            return h(
              'li',
              { key: o.id },
              h(
                'button',
                { type: 'button', className: 'pb-share__opt', onClick: function () { pick(o.id); } },
                h('span', { className: 'pb-share__ico' }, h(ShareIcon, { name: o.icon || o.id })),
                h('span', null, o.label)
              )
            );
          })
        ),
        h('p', { className: 'pb-share__msg', role: 'status', 'aria-live': 'polite' }, msg)
      )
    );

    return h(
      React.Fragment,
      null,
      h(
        'button',
        {
          ref: btnRef,
          type: 'button',
          className: cx('pb-btn', 'pb-btn--' + (props.variant || 'secondary'), 'pb-btn--md', props.fullWidth && 'pb-btn--full', props.className),
          'aria-haspopup': 'dialog',
          'aria-expanded': open,
          onClick: function () { setOpen(true); }
        },
        h('span', { className: 'pb-btn__icon', 'aria-hidden': true }, h(ShareIcon, { name: 'share' })),
        h('span', null, props.label || '공유하기')
      ),
      dialog
    );
  }

  /* AdminBar — 임원 모드 띠 */
  function AdminBar(props) {
    return h(
      'div',
      { className: cx('pb-admin', props.className), role: 'region', 'aria-label': '임원 모드' },
      h('span', { className: 'pb-admin__dot', 'aria-hidden': true }),
      h('div', { className: 'pb-admin__text' },
        h('strong', null, '임원 모드 · ' + (props.name || '') + (props.role ? ' (' + props.role + ')' : '')),
        h('span', null, props.hint || '새 글 · 고치기 · 지우기 버튼이 함께 보입니다.')),
      h(Button, { variant: 'outline', onClick: props.onExit }, '임원 모드 끝내기')
    );
  }

  window.Presbytery = { Button: Button, Badge: Badge, Card: Card, VoteCard: VoteCard, ShareButton: ShareButton, AdminBar: AdminBar };
})();
