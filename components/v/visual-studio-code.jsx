import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xc62nub8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xc62nub8y"/>`,
		"fallback": "meteor-icons:visual-studio-code",
	});
}

export default Component;
