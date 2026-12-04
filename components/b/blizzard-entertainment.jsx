import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xbu29gb4k.css';
import '../../css/k/k3_vrzbvt.css';

const viewBox = {"width":1000,"height":520.683};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xbu29gb4k"/><path class="k3_vrzbvt"/>`,
		"fallback": "thesvg-color:blizzard-entertainment",
	});
}

export default Component;
