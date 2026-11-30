import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ufzywrbee.css';
import '../../css/q/qiqc24nqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ufzywrbee"/><path class="qiqc24nqb"/>`,
		"fallback": "lucide-extended:file-text-sparkles-filled",
	});
}

export default Component;
