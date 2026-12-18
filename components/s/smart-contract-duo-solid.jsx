import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gwyv3oqmb.css';
import '../../css/r/rmv-h4bpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gwyv3oqmb"/><path clip-rule="evenodd" class="rmv-h4bpg"/>`,
		"fallback": "pikaicons:smart-contract-duo-solid",
	});
}

export default Component;
