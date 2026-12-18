import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c7-rghnnr.css';
import '../../css/c/c045fqbvp.css';
import '../../css/w/wx-ka7k3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c7-rghnnr"/><path class="c045fqbvp"/><path class="wx-ka7k3u"/></g>`,
		"fallback": "kubai-line:clapperboard",
	});
}

export default Component;
