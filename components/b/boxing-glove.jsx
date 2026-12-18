import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xfd__fssy.css';
import '../../css/j/jb01bacjy.css';
import '../../css/e/eqodcibzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xfd__fssy"/><path class="jb01bacjy"/><path class="eqodcibzz"/></g>`,
		"fallback": "kubai-line:boxing-glove",
	});
}

export default Component;
