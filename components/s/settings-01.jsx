import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/te1c5_bju.css';
import '../../css/d/diqasac-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="te1c5_bju"/><path class="diqasac-o"/>`,
		"fallback": "pikaicons:settings-01",
	});
}

export default Component;
