import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pwcaz7elx.css';
import '../../css/i/iuc8o-b8u.css';
import '../../css/j/jnp1gs9bf.css';
import '../../css/e/eehpvfb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pwcaz7elx"/><path class="iuc8o-b8u"/><path class="jnp1gs9bf"/><path class="eehpvfb8y"/></g>`,
		"fallback": "kubai-line:pen-tool",
	});
}

export default Component;
