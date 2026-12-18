import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a-m73rbey.css';
import '../../css/t/tbw7m38np.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a-m73rbey"/><path class="tbw7m38np"/>`,
		"fallback": "pikaicons:eye-on",
	});
}

export default Component;
