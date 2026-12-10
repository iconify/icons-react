import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.slxmpac5a {
  fill: currentColor;
  d: path("M7.53 13.538a.751.751 0 0 1 1.44.424l-2.5 8.5a.751.751 0 0 1-1.44-.424zM12.172 2c.53 0 1.04.21 1.415.586l5.827 5.827c.375.375.586.885.586 1.415V20a2 2 0 0 1-2 2h-7.75v-.002c.482 0 .962-.196 1.308-.584l.812-.914H18a.5.5 0 0 0 .5-.5V10H14a2 2 0 0 1-2-2V3.5H6a.5.5 0 0 0-.5.5v10.782A2 2 0 0 0 4 13.768V4a2 2 0 0 1 2-2zM3.189 15.252a.75.75 0 0 1 1.122.996L2.753 18l1.558 1.752a.75.75 0 0 1-1.122.996l-2-2.25a.75.75 0 0 1 0-.996zm6.563-.062a.75.75 0 0 1 1.059.062l2 2.25a.75.75 0 0 1 0 .996l-2 2.25a.75.75 0 0 1-1.122-.996L11.247 18L9.69 16.248a.75.75 0 0 1 .063-1.059M13.5 8a.5.5 0 0 0 .5.5h3.379L13.5 4.621z");
}
</style><path class="slxmpac5a"/>`,
		"fallback": "fluent:document-code-24-regular",
	});
}

export default Component;
