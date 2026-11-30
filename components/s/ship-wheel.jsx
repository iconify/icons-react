import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/npvzqtb9t.css';
import '../../css/p/pm8z7wo2g.css';
import '../../css/k/kfdgg91bl.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="npvzqtb9t"/><path class="pm8z7wo2g"/><path class="kfdgg91bl"/></g>`,
		"fallback": "kubai-duotone:ship-wheel",
	});
}

export default Component;
