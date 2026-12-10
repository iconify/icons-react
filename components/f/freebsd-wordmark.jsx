import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wyhn-tb3g.css';
import '../../css/y/yn_top7jb.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wyhn-tb3g"/><path class="yn_top7jb"/>`,
		"fallback": "devicon:freebsd-wordmark",
	});
}

export default Component;
