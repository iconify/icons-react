import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/ztypbgg3y.css';
import '../../css/k/k9249bzam.css';
import '../../css/b/bx2qh3bok.css';
import '../../css/b/bo003ofvm.css';
import '../../css/q/qhtphefxj.css';
import '../../css/n/nljk8lbjn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG2XiySd4j" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ztypbgg3y"/></mask><mask id="SVG4kwdPcWQ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="k9249bzam"/></mask></defs><g mask="url(#SVG4kwdPcWQ)"><g mask="url(#SVG2XiySd4j)"><path class="bx2qh3bok"/></g></g><g mask="url(#SVG4kwdPcWQ)"><path class="bo003ofvm"/></g><path class="qhtphefxj"/><path class="nljk8lbjn"/></g>`,
		"fallback": "kubai-duotone:dial-pad",
	});
}

export default Component;
