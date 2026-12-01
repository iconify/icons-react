import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flen3tbdj.css';
import '../../css/o/orw5edcdj.css';
import '../../css/y/yszxwfldb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="flen3tbdj"><path class="orw5edcdj"/><path class="yszxwfldb"/></g>`,
		"fallback": "codex:leaf",
	});
}

export default Component;
