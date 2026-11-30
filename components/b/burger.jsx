import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/z/ztj7o5b7q.css';
import '../../css/z/z9yeag60u.css';
import '../../css/g/gn-9kjb6t.css';
import '../../css/p/pb310x7ub.css';
import '../../css/s/sw3c80b8n.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGLstbVbMu" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="ztj7o5b7q"/></mask></defs><g mask="url(#SVGLstbVbMu)"><path class="z9yeag60u"/></g><g mask="url(#SVGLstbVbMu)"><path class="gn-9kjb6t"/></g><g mask="url(#SVGLstbVbMu)"><path class="pb310x7ub"/></g><path class="sw3c80b8n"/></g>`,
		"fallback": "kubai-duotone:burger",
	});
}

export default Component;
