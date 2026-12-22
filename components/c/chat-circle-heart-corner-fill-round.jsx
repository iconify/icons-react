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
		"content": `<style>.sm7g_sszz {
  fill: currentColor;
  d: path("m7.869 21.046l-4.673.935a1 1 0 0 1-1.177-1.177l.935-4.673a9.944 9.944 0 1 1 18.986-4.42a1 1 0 0 1-1.205 1.008a4.5 4.5 0 0 0-.951-.099h-3.565c-1.112 0-2.208.406-3.007 1.188c-.816.797-1.233 1.895-1.211 3.029c.026 1.316.648 2.444 1.546 3.375a1 1 0 0 1-.628 1.69a9.96 9.96 0 0 1-5.05-.856M18 15.229a3 3 0 0 1 1.781-.604c.857 0 1.674.421 2.033 1.224a2.2 2.2 0 0 1 .186.901c-.001 1.587-1.757 2.865-3.027 3.606a9 9 0 0 1-.526.288a1 1 0 0 1-.894 0a11 11 0 0 1-1.653-1.032c-.9-.675-1.899-1.65-1.9-2.862c0-.614.245-1.209.719-1.609c.844-.71 2.095-.634 3.006-.095q.142.084.275.183");
}
</style><path class="sm7g_sszz"/>`,
		"fallback": "coolicons:chat-circle-heart-corner-fill-round",
	});
}

export default Component;
