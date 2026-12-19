import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/x/x4gwiib9p.css';
import '../../css/s/s7dwcru6n.css';
import '../../css/c/cqz15jbfa.css';
import '../../css/u/usv79-6wk.css';
import '../../css/c/cmacoz1rm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="x4gwiib9p"/><path class="s7dwcru6n"/><path class="cqz15jbfa"/><path class="usv79-6wk"/><path class="cmacoz1rm"/></g>`,
		"fallback": "fmicon:note-favorite-twotone",
	});
}

export default Component;
