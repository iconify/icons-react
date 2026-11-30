import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/x/xljqbbu1v.css';
import '../../css/m/mzmniv6cs.css';
import '../../css/e/emsqzn0mk.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGep8xpeen" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="xljqbbu1v"/></mask></defs><g mask="url(#SVGep8xpeen)"><path class="mzmniv6cs"/></g><path class="emsqzn0mk"/></g>`,
		"fallback": "kubai-duotone:cloud-lightning",
	});
}

export default Component;
