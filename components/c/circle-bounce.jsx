import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zzj77izzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zzj77izzb"/>`,
		"fallback": "vadivam:circle-bounce",
	});
}

export default Component;
