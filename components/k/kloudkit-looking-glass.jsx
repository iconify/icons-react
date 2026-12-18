import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f42yyob3l.css';
import '../../css/r/r-65bobnl.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f42yyob3l"/><path class="r-65bobnl"/>`,
		"fallback": "selfhst:kloudkit-looking-glass",
	});
}

export default Component;
