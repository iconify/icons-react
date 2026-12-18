import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/n/nfy4mdtik.css';
import '../../css/z/zn0w2qbzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="nfy4mdtik"/><path class="zn0w2qbzw"/></g>`,
		"fallback": "biskit:question-mark",
	});
}

export default Component;
