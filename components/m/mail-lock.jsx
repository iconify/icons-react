import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a8z8h2bbt.css';
import '../../css/y/y3n18krjz.css';
import '../../css/f/f6vb-54jb.css';
import '../../css/o/o3x71ru4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a8z8h2bbt"/><path class="y3n18krjz"/><path class="f6vb-54jb"/><path class="o3x71ru4x"/></g>`,
		"fallback": "kubai-line:mail-lock",
	});
}

export default Component;
