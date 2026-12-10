import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kzl4oqbra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kzl4oqbra"/>`,
		"fallback": "tabler:square-corner-top-right",
	});
}

export default Component;
