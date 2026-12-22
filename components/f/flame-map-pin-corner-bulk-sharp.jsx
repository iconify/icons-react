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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.vkk818r3p {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9.981 2.804c.447 2.231 1.826 4.049 3.62 5.396q.056.044.106.093q.443.443.804.957c.164.235.22.528.154.807c-.067.278-.25.514-.502.649a5.7 5.7 0 0 0-1.44 1.082a5.9 5.9 0 0 0-1.236 1.83c-.447 1.013-.573 2.129-.442 3.223c.137 1.136.529 2.226 1.096 3.216a1 1 0 0 1-.489 1.422a6.9 6.9 0 0 1-3.358.486A6.986 6.986 0 0 1 2 15c0-1.311.34-2.752 1.292-3.707A1.002 1.002 0 0 1 5 12a1.002 1.002 0 0 0 1.707.707A1 1 0 0 0 7 12c0-.365-.035-.737-.152-1.085c-.1-.298-.26-.579-.413-.853a17 17 0 0 1-.329-.615c-.336-.673-.554-1.407-.584-2.162a4.7 4.7 0 0 1 .363-2.001c.508-1.236 1.461-2.24 2.49-3.065a1 1 0 0 1 1.606.585");
}

.znwteqb7e {
  d: path("M15.184 20.777C13.952 19.518 13 17.798 13 16a4 4 0 0 1 .315-1.557c.2-.476.491-.907.857-1.271A3.98 3.98 0 0 1 17 12c1.064 0 2.078.418 2.828 1.172c.366.364.657.795.857 1.271c.209.492.316 1.022.315 1.557c0 2.286-1.588 4.594-3.445 5.832a1 1 0 0 1-1.11 0a8 8 0 0 1-1.261-1.055m2.523-5.484a.999.999 0 1 0-1.414 1.414a.999.999 0 1 0 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="vkk818r3p"/><path class="znwteqb7e"/></g>`,
		"fallback": "coolicons:flame-map-pin-corner-bulk-sharp",
	});
}

export default Component;
