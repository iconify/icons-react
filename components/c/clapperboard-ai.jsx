import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tapib0gxg.css';
import '../../css/c/c045fqbvp.css';
import '../../css/w/wx-ka7k3u.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tapib0gxg"/><path class="c045fqbvp"/><path class="wx-ka7k3u"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:clapperboard-ai",
	});
}

export default Component;
