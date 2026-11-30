import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mrdvg4bpj.css';
import '../../css/b/bzjj-jmcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mrdvg4bpj"/><path class="bzjj-jmcj"/></g>`,
		"fallback": "kineticons:cross-filled",
	});
}

export default Component;
