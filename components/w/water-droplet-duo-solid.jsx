import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m5a8uxbxd.css';
import '../../css/y/yi6v78vup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="m5a8uxbxd"/><path class="yi6v78vup"/>`,
		"fallback": "pikaicons:water-droplet-duo-solid",
	});
}

export default Component;
