import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jgveknx6m.css';
import '../../css/e/eb6ap9byv.css';
import '../../css/z/z_6rxid7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jgveknx6m"/><path class="eb6ap9byv"/><path class="z_6rxid7c"/>`,
		"fallback": "pikaicons:toggle-on-contrast",
	});
}

export default Component;
