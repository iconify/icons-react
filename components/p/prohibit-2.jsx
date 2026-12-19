import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/caet4pbhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="caet4pbhv"/>`,
		"fallback": "qingicon:prohibit-2",
	});
}

export default Component;
