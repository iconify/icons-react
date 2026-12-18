import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/c/cvgwuabsx.css';
import '../../css/l/lezm5ocos.css';
import '../../css/i/ita_91kpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="cvgwuabsx"/><path class="lezm5ocos"/></g><path class="ita_91kpt"/>`,
		"fallback": "pikaicons:shopping-cart-duo-stroke",
	});
}

export default Component;
