import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kqtlg8b3k.css';
import '../../css/s/sl69sv5fx.css';
import '../../css/s/stecsibwx.css';
import '../../css/y/y6as_cc0b.css';
import '../../css/a/alunfy3zr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kqtlg8b3k wm-k"/><path class="sl69sv5fx wm-k"/><path class="stecsibwx wm-k"/><path class="wm-k y6as_cc0b"/><path class="alunfy3zr wm-shine"/></g>`,
		"fallback": "withicons-anime:arrow-big-down",
	});
}

export default Component;
