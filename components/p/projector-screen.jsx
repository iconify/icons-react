import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/u/unbfekz3a.css';
import '../../css/k/kxw0-bv9e.css';
import '../../css/o/oiv0icc7d.css';
import '../../css/u/uv9z-3bzp.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGd7iGQccz" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="unbfekz3a"/></mask></defs><g mask="url(#SVGd7iGQccz)"><path class="kxw0-bv9e"/></g><path class="oiv0icc7d"/><path class="uv9z-3bzp"/></g>`,
		"fallback": "kubai-duotone:projector-screen",
	});
}

export default Component;
