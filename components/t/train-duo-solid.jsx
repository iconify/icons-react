import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c9-hb8b8y.css';
import '../../css/h/hnqe1ipvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="c9-hb8b8y"/><path clip-rule="evenodd" class="hnqe1ipvq"/>`,
		"fallback": "pikaicons:train-duo-solid",
	});
}

export default Component;
