import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/flen3tbdj.css';
import '../../css/q/qpjmpve6o.css';
import '../../css/z/z4qo09xni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="flen3tbdj"><path class="qpjmpve6o"/><circle class="z4qo09xni"/></g>`,
		"fallback": "codex:camera",
	});
}

export default Component;
