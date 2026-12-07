import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lvdh3ybpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="lvdh3ybpu"/>`,
		"fallback": "reicon:npm",
	});
}

export default Component;
