import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bsov2kb9t.css';
import '../../css/v/vbp9e9bha.css';
import '../../css/k/k6ivkqbcb.css';
import '../../css/o/okp7pp4nk.css';
import '../../css/e/e68h271iz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bsov2kb9t"/><path class="vbp9e9bha"/><path class="k6ivkqbcb"/><path class="okp7pp4nk"/><path class="e68h271iz"/></g>`,
		"fallback": "kineticons:house-plus-duotone",
	});
}

export default Component;
