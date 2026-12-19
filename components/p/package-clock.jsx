import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qbmipm97t.css';
import '../../css/c/cwezm0nix.css';
import '../../css/d/da9uw3blb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qbmipm97t"/><circle class="cwezm0nix"/><path class="da9uw3blb"/></g>`,
		"fallback": "siunta:package-clock",
	});
}

export default Component;
