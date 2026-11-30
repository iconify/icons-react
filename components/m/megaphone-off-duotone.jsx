import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2ssjr6wv.css';
import '../../css/g/giayhddwb.css';
import '../../css/m/mxuubybyt.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/i/i58tk4-wx.css';
import '../../css/f/fwyf93qcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c2ssjr6wv"/><path class="giayhddwb"/><path class="mxuubybyt"/><path class="sxs-rfblv"/><path class="i58tk4-wx"/><path class="fwyf93qcw"/></g>`,
		"fallback": "kineticons:megaphone-off-duotone",
	});
}

export default Component;
