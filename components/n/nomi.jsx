import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sajrplb-y.css';
import '../../css/p/phte4nbix.css';
import '../../css/s/suz_rvesx.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sajrplb-y"/><path class="phte4nbix"/><path class="suz_rvesx"/>`,
		"fallback": "devicon:nomi",
	});
}

export default Component;
