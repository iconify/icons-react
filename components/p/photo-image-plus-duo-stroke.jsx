import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hu7nugbad.css';
import '../../css/n/nhkuhvizk.css';
import '../../css/k/kuqojuhvb.css';
import '../../css/k/k-auuuq0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hu7nugbad"/><path class="nhkuhvizk"/><path clip-rule="evenodd" class="kuqojuhvb"/><path clip-rule="evenodd" class="k-auuuq0o"/>`,
		"fallback": "pikaicons:photo-image-plus-duo-stroke",
	});
}

export default Component;
