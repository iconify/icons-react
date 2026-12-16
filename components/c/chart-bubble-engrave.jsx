import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/thns5xtvf.css';
import '../../css/i/i8ycrbbjm.css';
import '../../css/o/on_at9b6w.css';
import '../../css/c/cw36_6mco.css';
import '../../css/f/fule2z54o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="thns5xtvf wm-k"/><path class="i8ycrbbjm wm-a"/><path class="on_at9b6w wm-shadow"/><path class="cw36_6mco wm-a"/><path class="fule2z54o wm-k"/></g>`,
		"fallback": "withicons:chart-bubble-engrave",
	});
}

export default Component;
