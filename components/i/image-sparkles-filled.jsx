import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zduarrb-n.css';
import '../../css/i/ieo7dwo4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="zduarrb-n"/><path class="ieo7dwo4b"/>`,
		"fallback": "lucide-extended:image-sparkles-filled",
	});
}

export default Component;
