import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/r/r8sv5osfn.css';
import '../../css/y/y0jvicbli.css';
import '../../css/j/j3la8jpnb.css';
import '../../css/x/xwh5j0bsd.css';
import '../../css/k/kfdgg91bl.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG8wyF9TvC" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="r8sv5osfn"/></mask><mask id="SVGQf9XLcUF" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="y0jvicbli"/></mask></defs><g mask="url(#SVGQf9XLcUF)"><g mask="url(#SVG8wyF9TvC)"><path class="j3la8jpnb"/></g></g><path class="xwh5j0bsd"/><path class="kfdgg91bl"/></g>`,
		"fallback": "kubai-duotone:git-commit",
	});
}

export default Component;
