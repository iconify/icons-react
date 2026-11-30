import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vkcejnk1j.css';
import '../../css/o/omi4i4cer.css';
import '../../css/f/f3sjsac1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vkcejnk1j"/><path class="omi4i4cer"/><path class="f3sjsac1e"/></g>`,
		"fallback": "lucide-extended:file-text-sparkles-duotone",
	});
}

export default Component;
