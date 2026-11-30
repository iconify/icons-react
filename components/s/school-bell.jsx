import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/e/e2c8jz_3x.css';
import '../../css/z/zg19-0buj.css';
import '../../css/x/xqt6egx7z.css';
import '../../css/l/luh2r--5h.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGe5a2reCJ" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="e2c8jz_3x"/></mask></defs><g mask="url(#SVGe5a2reCJ)" transform="translate(-.664 -.664)scale(1.083)"><path class="zg19-0buj"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="xqt6egx7z"/><path transform="translate(-.664 -.664)scale(1.083)" class="luh2r--5h"/></g>`,
		"fallback": "kubai-duotone:school-bell",
	});
}

export default Component;
