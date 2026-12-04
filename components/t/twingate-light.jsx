import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b_gdbu8ii.css';

const viewBox = {"width":12,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="b_gdbu8ii"/>`,
		"fallback": "thesvg-color:twingate-light",
	});
}

export default Component;
