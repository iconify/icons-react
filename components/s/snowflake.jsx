import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/sguknebfg.css';
import '../../css/u/u41d7g14x.css';
import '../../css/n/n_ej8u00d.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGkg4hobTh" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="sguknebfg"/></mask></defs><g mask="url(#SVGkg4hobTh)"><path class="u41d7g14x"/></g><path class="n_ej8u00d"/></g>`,
		"fallback": "kubai-duotone:snowflake",
	});
}

export default Component;
