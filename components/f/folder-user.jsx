import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c6_atlbbz.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/g/g40tjpb9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c6_atlbbz"/><path class="iphwh6h1s"/><path class="g40tjpb9i"/></g>`,
		"fallback": "kubai-line:folder-user",
	});
}

export default Component;
