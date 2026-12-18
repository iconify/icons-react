import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/or1arqbzz.css';
import '../../css/v/v6ibq0bfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="or1arqbzz"/><path class="v6ibq0bfp"/></g>`,
		"fallback": "kubai-line:folder-open",
	});
}

export default Component;
