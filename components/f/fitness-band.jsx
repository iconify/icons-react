import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/k/k3tpt68th.css';
import '../../css/y/y43m0fgsw.css';
import '../../css/t/t2u6373mj.css';
import '../../css/c/c4rj2qb1z.css';
import '../../css/g/g4fk0rm-m.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG2xnnPbsv" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="k3tpt68th"/></mask><mask id="SVG4oeQIdgx" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="y43m0fgsw"/></mask></defs><g mask="url(#SVG4oeQIdgx)"><g mask="url(#SVG2xnnPbsv)"><path class="t2u6373mj"/></g></g><path class="c4rj2qb1z"/><path class="g4fk0rm-m"/></g>`,
		"fallback": "kubai-duotone:fitness-band",
	});
}

export default Component;
