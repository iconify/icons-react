import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xi3oxvi9p.css';
import '../../css/t/taqlnesjz.css';
import '../../css/h/hg10_ibqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xi3oxvi9p"/><path class="taqlnesjz"/><path class="hg10_ibqk"/></g>`,
		"fallback": "kubai-line:protractor",
	});
}

export default Component;
