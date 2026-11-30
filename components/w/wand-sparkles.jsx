import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/otlqz6q3a.css';
import '../../css/s/srxz3pvgj.css';
import '../../css/j/j3-3o2b7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="otlqz6q3a"/><path class="srxz3pvgj"/><path class="j3-3o2b7i"/></g>`,
		"fallback": "kubai-line:wand-sparkles",
	});
}

export default Component;
