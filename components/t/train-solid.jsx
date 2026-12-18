import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ze00lsnqm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ze00lsnqm"/>`,
		"fallback": "pikaicons:train-solid",
	});
}

export default Component;
