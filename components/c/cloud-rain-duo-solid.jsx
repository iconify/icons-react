import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/ty62rdbml.css';
import '../../css/s/svu2-7bpk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ty62rdbml"/><path clip-rule="evenodd" class="svu2-7bpk"/>`,
		"fallback": "pikaicons:cloud-rain-duo-solid",
	});
}

export default Component;
