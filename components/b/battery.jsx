import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flen3tbdj.css';
import '../../css/p/p5bhs7b7r.css';
import '../../css/l/lsuvslbbn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="flen3tbdj"><rect class="p5bhs7b7r"/><path class="lsuvslbbn"/></g>`,
		"fallback": "codex:battery",
	});
}

export default Component;
