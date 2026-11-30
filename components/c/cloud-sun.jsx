import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/b/b8y96tbcy.css';
import '../../css/k/ku05q4bes.css';
import '../../css/q/qarea5boa.css';
import '../../css/v/vk2bi3big.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGGLDk0dSz" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="b8y96tbcy"/></mask></defs><g mask="url(#SVGGLDk0dSz)"><path class="ku05q4bes"/></g><g mask="url(#SVGGLDk0dSz)"><path class="qarea5boa"/></g><path class="vk2bi3big"/></g>`,
		"fallback": "kubai-line:cloud-sun",
	});
}

export default Component;
