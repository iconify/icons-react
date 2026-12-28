import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jq0efab-j.css';
import '../../css/k/kn7m2jbma.css';
import '../../css/p/pzwkfybat.css';
import '../../css/k/krm13cc6s.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jq0efab-j"/><path class="kn7m2jbma"/><path class="pzwkfybat"/><path class="krm13cc6s"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:luggage-ai",
	});
}

export default Component;
