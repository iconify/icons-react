import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lu_yn-l9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lu_yn-l9v"/>`,
		"fallback": "qingicon:rectangle-clapperboard-pencil-simple",
	});
}

export default Component;
