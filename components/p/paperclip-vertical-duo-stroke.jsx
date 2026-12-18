import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/myko9cb-d.css';
import '../../css/z/z6f3ps9tf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="myko9cb-d"/><path class="z6f3ps9tf"/>`,
		"fallback": "pikaicons:paperclip-vertical-duo-stroke",
	});
}

export default Component;
