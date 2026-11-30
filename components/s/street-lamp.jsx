import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/v/vfoib1bzr.css';
import '../../css/g/gqt6lcb-x.css';
import '../../css/a/ajs-ftb0i.css';
import '../../css/o/okqxuccze.css';
import '../../css/i/ii231p_7t.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGyzfGueNF" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="vfoib1bzr"/></mask><mask id="SVGMmDnlbTU" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="gqt6lcb-x"/></mask></defs><g mask="url(#SVGMmDnlbTU)"><g mask="url(#SVGyzfGueNF)"><path class="ajs-ftb0i"/></g></g><g mask="url(#SVGMmDnlbTU)"><g mask="url(#SVGyzfGueNF)"><path class="okqxuccze"/></g></g><path class="ii231p_7t"/></g>`,
		"fallback": "kubai-duotone:street-lamp",
	});
}

export default Component;
